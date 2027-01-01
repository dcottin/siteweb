"""Réduit les polices du PDF aux signes utilisés (public/pdf/).

À lancer dans un dossier qui contient les polices variables de Google Fonts (licence OFL) :
dm.ttf (DM Sans), s_21.ttf (STIX Two Text droit), s_28.ttf (STIX Two Text italique).
"""
import os
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont as inst
from fontTools import subset
O=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','public','pdf'); os.makedirs(O,exist_ok=True)
U=set(range(0x20,0x7f))|set(range(0xa0,0x180))|set(range(0x391,0x3ca))|set(map(ord,'’‘“”…–—•‑€′″√∩∪∈∉∅≤≥⩽⩾≈≠∞→←↔↑↓↦↗↘−×÷±·°²³⁰¹⁴⁵⁶⁷⁸⁹⁻⁺ⁿ₀₁₂₃₄₅₆₇₈₉ₙₓ⊥⟂∥∠∆ΔΣ∑ℝℕ✓✗✖●■□▲△★◯○ȳȲ\u0304\u0305\u0302\u20d7\u202f\u2009'))
def go(f,name,axes=None):
  t=TTFont(f)
  if axes: t=inst(t,axes)
  o=subset.Options(); o.layout_features=[]; o.hinting=False; o.notdef_outline=True; o.drop_tables+=['DSIG','GPOS','GSUB','GDEF','STAT','HVAR','MVAR']; o.name_IDs=[1,2,4,6]
  s=subset.Subsetter(o); s.populate(unicodes=U); s.subset(t); t.save(f'{O}/{name}.ttf'); print(name,os.path.getsize(f'{O}/{name}.ttf'),len(t.getBestCmap()),t['hhea'].ascent/t['head'].unitsPerEm, [hex(u) for u in U if u not in t.getBestCmap()][:5])
for n,w in (('sans-400',400),('sans-700',700),('sans-800',800)): go('dm.ttf',n,{'opsz':14,'wght':w})
go('s_21.ttf','stix-400',{'wght':400}); go('s_21.ttf','stix-700',{'wght':700})
go('s_28.ttf','stix-400i',{'wght':400}); go('s_28.ttf','stix-700i',{'wght':700})
go('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf','signes')
