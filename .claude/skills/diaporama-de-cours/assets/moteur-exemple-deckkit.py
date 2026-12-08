"""Layout helpers for the 20 x 11.25 in deck (charte : marine, Georgia, Arial, Courier New)."""
import re
import copy
from pptx import Presentation
from pptx.util import Inches, Pt, Emu
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR, MSO_AUTO_SIZE
from pptx.enum.shapes import MSO_SHAPE, MSO_CONNECTOR
from pptx.enum.dml import MSO_LINE
from pptx.opc.constants import RELATIONSHIP_TYPE as RT
from pptx.oxml.ns import qn
from lxml import etree
from PIL import ImageFont

# ---------------------------------------------------------------- palette
NAVY = "103A5C"; NAVY_D = "0C2E49"; INK = "15212E"; BODY = "33424F"; MUTED = "5A6B7A"; FAINT = "8493A1"
BLUE = "1C628F"; SKY = "5E9EC9"; PALE = "CFE0EE"; ICE = "9FCDEC"
CARD = "EEF4F8"; CARD_L = "F5F9FC"; LINE = "D9E2EA"; WHITE = "FFFFFF"
GREEN = "2F7D4E"; GREEN_BG = "EAF4EE"; TERRA = "B5532A"; PEACH_BG = "FBEEE7"; BLUE_BG = "EAF2FB"
TEAL = "2A7A72"; MINT_BG = "E6F3F1"; AMBER = "A66A12"; AMBER_BG = "FBF3E4"
H = "Georgia"; B = "Arial"; M = "Courier New"

SW, SH = 20.0, 11.25
X0, X1 = 1.25, 18.75
CW = X1 - X0

# ---------------------------------------------------------------- typography (French)
NB = " "


def fr(s):
    if not s:
        return s
    s = s.replace("\u2014", ",")  # never an em dash
    s = re.sub(r" ([:;?!»])", NB + r"\1", s)
    s = re.sub(r"« ", "«" + NB, s)
    s = re.sub(r"\b(Mme|Mlle|Dr|M\.) ", lambda m: m.group(1) + NB, s)
    s = re.sub(r"(\d) (%|ans\b|mois\b|séances\b|patients\b|participants\b|adultes\b|cliniciens\b|soignants\b|études\b|points\b|semaines\b)", lambda m: m.group(1) + NB + m.group(2), s)
    s = re.sub(r"(\d) (\d{3})\b", r"\1" + NB + r"\2", s)
    s = s.replace("ça va", "ça" + NB + "va").replace("Ça va", "Ça" + NB + "va")
    s = s.replace("+ 1", "+" + NB + "1").replace("3 +", "3" + NB + "+").replace("Big 3", "Big" + NB + "3")
    return s


# ---------------------------------------------------------------- measuring
_FONTS = {}


def _font(face, size_pt, bold=False, italic=False):
    key = (face, bold, italic)
    if key not in _FONTS:
        if face == H:
            path = "/usr/share/fonts/truetype/google-fonts/ofl/gelasio/Gelasio-Italic[wght].ttf" if italic else "/usr/share/fonts/truetype/google-fonts/ofl/gelasio/Gelasio[wght].ttf"
            f = ImageFont.truetype(path, 200)
            try:
                f.set_variation_by_axes([700 if bold else 400])
            except Exception:
                pass
        elif face == M:
            f = ImageFont.truetype("/usr/share/fonts/truetype/liberation/LiberationMono-Regular.ttf", 200)
        else:
            name = "LiberationSans-" + ("BoldItalic" if bold and italic else "Bold" if bold else "Italic" if italic else "Regular") + ".ttf"
            f = ImageFont.truetype("/usr/share/fonts/truetype/liberation/" + name, 200)
        _FONTS[key] = f
    return _FONTS[key]


def text_w(s, face, size_pt, bold=False, italic=False):
    f = _font(face, size_pt, bold, italic)
    return f.getlength(s) / 200 * size_pt / 72.0


def wrap_lines(text, face, size_pt, width_in, bold=False, italic=False):
    lines = 0
    for para in text.split("\n"):
        words = para.split(" ")
        cur = ""
        n = 1
        for w in words:
            t = (cur + " " + w).strip()
            if text_w(t, face, size_pt, bold, italic) * 1.03 > width_in and cur:
                n += 1
                cur = w
            else:
                cur = t
        lines += n
    return lines


WARN = []

# ---------------------------------------------------------------- presentation


def new_presentation():
    prs = Presentation()
    prs.slide_width = Inches(SW)
    prs.slide_height = Inches(SH)
    theme_part = prs.slide_master.part.part_related_by(RT.THEME)
    root = etree.fromstring(theme_part.blob)
    ns = {"a": "http://schemas.openxmlformats.org/drawingml/2006/main"}
    root.find(".//a:majorFont/a:latin", ns).set("typeface", H)
    root.find(".//a:minorFont/a:latin", ns).set("typeface", B)
    scheme = {"dk1": INK, "lt1": WHITE, "dk2": NAVY, "lt2": CARD, "accent1": BLUE, "accent2": SKY, "accent3": GREEN,
              "accent4": TERRA, "accent5": FAINT, "accent6": TEAL, "hlink": BLUE, "folHlink": MUTED}
    cs = root.find(".//a:clrScheme", ns)
    cs.set("name", "Charte TPB")
    for k, v in scheme.items():
        el = cs.find("a:" + k, ns)
        for ch in list(el):
            el.remove(ch)
        srgb = etree.SubElement(el, qn("a:srgbClr"))
        srgb.set("val", v)
    theme_part._blob = etree.tostring(root, xml_declaration=True, encoding="UTF-8", standalone=True)
    return prs


def blank(prs, bg=None):
    s = prs.slides.add_slide(prs.slide_layouts[6])
    if bg:
        fill = s.background.fill
        fill.solid()
        fill.fore_color.rgb = RGBColor.from_string(bg)
    return s


# ---------------------------------------------------------------- text
_MARK = re.compile(r"(\*\*.+?\*\*|__.+?__|\[\[.+?\]\])")


def runs_of(s, base):
    """Mini markup: **bold**, __italic__, [[colored accent]]."""
    out = []
    for part in _MARK.split(s):
        if not part:
            continue
        o = dict(base)
        if part.startswith("**") and part.endswith("**"):
            o["b"] = True
            part = part[2:-2]
        elif part.startswith("__") and part.endswith("__"):
            o["i"] = True
            part = part[2:-2]
        elif part.startswith("[[") and part.endswith("]]"):
            o["color"] = o.get("accent", BLUE)
            o["b"] = True
            part = part[2:-2]
        out.append((part, o))
    return out


def _set_run(r, text, o):
    r.text = fr(text)
    f = r.font
    f.name = o.get("font", B)
    f.size = Pt(o.get("size", 22))
    f.bold = bool(o.get("b", False))
    f.italic = bool(o.get("i", False))
    f.color.rgb = RGBColor.from_string(o.get("color", BODY))
    rPr = r._r.get_or_add_rPr()
    rPr.set("lang", "fr-FR")
    if o.get("spc"):
        rPr.set("spc", str(int(o["spc"])))


def _bullet(p, color, indent_in=0.34, char="•", size_pct=100):
    pPr = p._p.get_or_add_pPr()
    pPr.set("marL", str(int(Inches(indent_in))))
    pPr.set("indent", str(int(-Inches(indent_in))))
    buClr = etree.SubElement(pPr, qn("a:buClr"))
    etree.SubElement(buClr, qn("a:srgbClr")).set("val", color)
    etree.SubElement(pPr, qn("a:buSzPct")).set("val", str(size_pct * 1000))
    bf = etree.SubElement(pPr, qn("a:buFont"))
    bf.set("typeface", "Arial")
    etree.SubElement(pPr, qn("a:buChar")).set("char", char)


def text(slide, x, y, w, h, paras, size=22, color=BODY, font=B, bold=False, italic=False, align="l",
         anchor="t", spacing=1.08, after=6, bullet=None, bullet_color=None, accent=BLUE, name=None, check=True,
         indent=0.34):
    """paras: str or list of str / dict(text=..., size=..., bullet=..., color=..., after=...)."""
    tb = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    if name:
        tb.name = name
    tf = tb.text_frame
    tf.word_wrap = True
    tf.auto_size = MSO_AUTO_SIZE.NONE
    tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = 0
    tf.vertical_anchor = {"t": MSO_ANCHOR.TOP, "m": MSO_ANCHOR.MIDDLE, "b": MSO_ANCHOR.BOTTOM}[anchor]
    if isinstance(paras, str):
        paras = [paras]
    total_h = 0.0
    for i, para in enumerate(paras):
        if isinstance(para, str):
            para = {"text": para}
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        psize = para.get("size", size)
        p.line_spacing = para.get("spacing", spacing)
        p.space_after = Pt(para.get("after", after))
        if para.get("before"):
            p.space_before = Pt(para["before"])
        p.alignment = {"l": PP_ALIGN.LEFT, "c": PP_ALIGN.CENTER, "r": PP_ALIGN.RIGHT}[para.get("align", align)]
        b = para.get("bullet", bullet)
        if b:
            _bullet(p, para.get("bullet_color", bullet_color or accent), indent_in=para.get("indent", indent), char=b if isinstance(b, str) else "•")
        base = {"font": para.get("font", font), "size": psize, "b": para.get("b", bold), "i": para.get("i", italic),
                "color": para.get("color", color), "accent": para.get("accent", accent), "spc": para.get("spc")}
        for t, o in runs_of(para["text"], base):
            _set_run(p.add_run(), t, o)
        if check:
            plain = re.sub(r"\*\*|__|\[\[|\]\]", "", fr(para["text"]))
            ww = w - (para.get("indent", indent) if b else 0)
            n = wrap_lines(plain, base["font"], psize, ww, base["b"], base["i"])
            total_h += n * psize * 1.2 * para.get("spacing", spacing) / 72 + para.get("after", after) / 72
    if check and total_h - (paras and 0) > h + 0.02:
        WARN.append(f"overflow? '{(paras[0] if isinstance(paras[0], str) else paras[0]['text'])[:50]}' need {total_h:.2f} in > box {h:.2f} in")
    return tb


# ---------------------------------------------------------------- shapes

def rect(slide, x, y, w, h, fill=None, line=None, lw=1.0, radius=None, name=None, dash=False):
    shp = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE if radius else MSO_SHAPE.RECTANGLE,
                                 Inches(x), Inches(y), Inches(w), Inches(h))
    if radius:
        shp.adjustments[0] = min(radius / min(w, h), 0.5)
    if fill:
        shp.fill.solid()
        shp.fill.fore_color.rgb = RGBColor.from_string(fill)
    else:
        shp.fill.background()
    if line:
        shp.line.color.rgb = RGBColor.from_string(line)
        shp.line.width = Pt(lw)
        if dash:
            shp.line.dash_style = MSO_LINE.DASH
    else:
        shp.line.fill.background()
    shp.shadow.inherit = False
    _nostyle(shp)
    if name:
        shp.name = name
    return shp


def _nostyle(shp):
    st = shp._element.find(qn("p:style"))
    if st is not None:
        shp._element.remove(st)


def oval(slide, x, y, d, fill=None, line=None, lw=1.0):
    shp = slide.shapes.add_shape(MSO_SHAPE.OVAL, Inches(x), Inches(y), Inches(d), Inches(d))
    if fill:
        shp.fill.solid()
        shp.fill.fore_color.rgb = RGBColor.from_string(fill)
    else:
        shp.fill.background()
    if line:
        shp.line.color.rgb = RGBColor.from_string(line)
        shp.line.width = Pt(lw)
    else:
        shp.line.fill.background()
    shp.shadow.inherit = False
    _nostyle(shp)
    return shp


def badge(slide, x, y, d, label, fill, color=WHITE, size=20, font=H, bold=True, line=None):
    o = oval(slide, x, y, d, fill=fill, line=line)
    tf = o.text_frame
    tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = 0
    tf.vertical_anchor = MSO_ANCHOR.MIDDLE
    p = tf.paragraphs[0]
    p.alignment = PP_ALIGN.CENTER
    _set_run(p.add_run(), label, {"font": font, "size": size, "b": bold, "color": color})
    return o


def pill(slide, x, y, w, h, label, fill, color=WHITE, size=16, font=B, bold=True):
    r = rect(slide, x, y, w, h, fill=fill, radius=h / 2)
    tf = r.text_frame
    tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = 0
    tf.vertical_anchor = MSO_ANCHOR.MIDDLE
    p = tf.paragraphs[0]
    p.alignment = PP_ALIGN.CENTER
    _set_run(p.add_run(), label, {"font": font, "size": size, "b": bold, "color": color})
    return r


def line(slide, x1, y1, x2, y2, color=LINE, w=1.25, arrow=False, dash=False, head=False):
    c = slide.shapes.add_connector(MSO_CONNECTOR.STRAIGHT, Inches(x1), Inches(y1), Inches(x2), Inches(y2))
    c.line.color.rgb = RGBColor.from_string(color)
    c.line.width = Pt(w)
    _nostyle(c)
    if dash:
        c.line.dash_style = MSO_LINE.DASH
    ln = c.line._get_or_add_ln()
    if head:
        h_ = etree.SubElement(ln, qn("a:headEnd"))
        h_.set("type", "triangle"); h_.set("w", "med"); h_.set("len", "med")
    if arrow:
        t_ = etree.SubElement(ln, qn("a:tailEnd"))
        t_.set("type", "triangle"); t_.set("w", "med"); t_.set("len", "med")
    return c


def picture(slide, path, x, y, w=None, h=None, alt=""):
    kw = {}
    if w is not None:
        kw["width"] = Inches(w)
    if h is not None:
        kw["height"] = Inches(h)
    pic = slide.shapes.add_picture(path, Inches(x), Inches(y), **kw)
    pic._element.nvPicPr.cNvPr.set("descr", fr(alt))
    return pic


def pic_fit(slide, path, x, y, w, h, alt="", align="c", valign="m"):
    """Place an image inside a box (x, y, w, h), keeping its ratio."""
    from PIL import Image
    iw, ih = Image.open(path).size
    r = min(w / iw, h / ih)
    pw, ph = iw * r, ih * r
    px = x + (w - pw) / 2 if align == "c" else (x if align == "l" else x + w - pw)
    py = y + (h - ph) / 2 if valign == "m" else (y if valign == "t" else y + h - ph)
    return picture(slide, path, px, py, w=pw, h=ph, alt=alt)


def notes(slide, txt):
    slide.notes_slide.notes_text_frame.text = fr(txt)


def slide_number(slide, n, color=FAINT):
    tb = slide.shapes.add_textbox(Inches(18.15), Inches(10.42), Inches(0.6), Inches(0.36))
    tf = tb.text_frame
    tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = 0
    p = tf.paragraphs[0]
    p.alignment = PP_ALIGN.RIGHT
    fld = etree.SubElement(p._p, qn("a:fld"))
    fld.set("id", "{B6F15528-21DE-4FAA-801E-634DDDAF4B2B}")
    fld.set("type", "slidenum")
    rPr = etree.SubElement(fld, qn("a:rPr"))
    rPr.set("lang", "fr-FR"); rPr.set("sz", "1500")
    sf = etree.SubElement(rPr, qn("a:solidFill"))
    etree.SubElement(sf, qn("a:srgbClr")).set("val", color)
    lat = etree.SubElement(rPr, qn("a:latin")); lat.set("typeface", B)
    t = etree.SubElement(fld, qn("a:t")); t.text = str(n)
    tb.name = "Numéro de diapositive"
    return tb
