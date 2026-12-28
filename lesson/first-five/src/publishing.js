import { diagramLanguage, tr } from '../../../lib/diagram-i18n.ts'
import { zipSync, strToU8 } from 'fflate'
import { diagram } from './diagrams.js'
import { W, H } from './ink.js'
import { familyFor, solve } from './relations.js'
export const filenames = ['題目', '提示', '講解', '解答']
export const pxWidth = (mm, dpi = 360) => Math.round((mm / 25.4) * dpi)
export function svgFile(fig, step, book) {
  return diagram(fig, step, book).svg
}
export function textFor(fig, step) {
  const { ask, steps, result } = solve(fig)
  return step ? [ask, ...steps.slice(0, step), ...(step === 3 ? [result] : [])] : [ask]
}
const word = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'
const rel = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships'
const wp = 'http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing'
const a = 'http://schemas.openxmlformats.org/drawingml/2006/main'
const pic = 'http://schemas.openxmlformats.org/drawingml/2006/picture'
const xml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
const escape = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const types =
  xml +
  '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'
const relationships = (rows) =>
  xml +
  '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
  rows
    .map(([id, type, target]) => `<Relationship Id="${id}" Type="${rel}/${type}" Target="${target}"/>`)
    .join('') +
  '</Relationships>'
function paragraph(text, bold = false, size = 24, br = false) {
  return `<w:p><w:pPr>${br ? '<w:pageBreakBefore/>' : ''}<w:spacing w:after="140" w:line="325" w:lineRule="auto"/></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:eastAsia="Microsoft JhengHei"/>${bold ? '<w:b/>' : ''}<w:sz w:val="${size}"/><w:lang w:val="${diagramLanguage() === 'en' ? 'en-GB' : 'zh-HK'}" w:eastAsia="zh-HK"/></w:rPr><w:t xml:space="preserve">${escape(text)}</w:t></w:r></w:p>`
}
// A paragraph border remains editable in Word and lets the student enter
// working on the line. Wide figures leave fewer lines on the same A4 page.
function workingLines(width) {
  const row =
    '<w:p><w:pPr><w:pBdr><w:bottom w:val="single" w:sz="5" w:space="1" w:color="A4B0B8"/><w:between w:val="single" w:sz="5" w:space="1" w:color="A4B0B8"/></w:pBdr><w:spacing w:before="0" w:after="0" w:line="610" w:lineRule="atLeast"/></w:pPr><w:r><w:t xml:space="preserve"> </w:t></w:r></w:p>'
  return row.repeat((width > 146 ? 5 : width > 120 ? 6 : 8))
}
function picture(index, width, description, height = width * H / W) {
  const dims = `cx="${Math.round(width * 36000)}" cy="${Math.round(height * 36000)}"`
  return `<w:p><w:pPr><w:spacing w:before="50" w:after="120"/><w:jc w:val="center"/></w:pPr><w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent ${dims}/><wp:docPr id="${index}" name="Figure ${index}" descr="${escape(description)}"/><wp:cNvGraphicFramePr><a:graphicFrameLocks noChangeAspect="1"/></wp:cNvGraphicFramePr><a:graphic><a:graphicData uri="${pic}"><pic:pic><pic:nvPicPr><pic:cNvPr id="${index}" name="figure${index}.png"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="rId${index}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext ${dims}/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r></w:p>`
}
// One self-contained document per version. Its archive contains only PNGs for that version.
export function docx(pages, step, width) {
  const media = [],
    relList = []
  const files = {
    '[Content_Types].xml': strToU8(types),
    '_rels/.rels': strToU8(relationships([['rId1', 'officeDocument', 'word/document.xml']])),
  }
  for (const [i, { no, fig, bytes }] of pages.entries()) {
    const n = i + 1,
      src = 'media/figure' + n + '.png'
    relList.push(['rId' + n, 'image', src])
    files['word/' + src] = bytes
    const [ask, ...rest] = textFor(fig, step)
    media.push(paragraph(`${no}.  ${familyFor(fig.kind).name}   ·   ${tr(filenames[step])}`, true, 30, i > 0))
    if (!step)
      media.push(paragraph(tr('姓名 ____________________　　 班別 __________　　 日期 __________'), false, 21))
    media.push(paragraph(ask))
    media.push(picture(n, width, familyFor(fig.kind).name + ' · ' + tr(filenames[step])))
    if (step > 0) rest.forEach((s, j) => media.push(paragraph(j === 3 ? s : `${j + 1}.  ${s}`, j === 3)))
    else media.push(paragraph(tr('計算過程及答案'), true, 23), workingLines(width))
  }
  const section =
    '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="960" w:right="960" w:bottom="960" w:left="960" w:header="440" w:footer="440" w:gutter="0"/></w:sectPr>'
  files['word/_rels/document.xml.rels'] = strToU8(relationships(relList))
  files['word/document.xml'] = strToU8(
    xml +
      `<w:document xmlns:w="${word}" xmlns:r="${rel}" xmlns:wp="${wp}" xmlns:a="${a}" xmlns:pic="${pic}"><w:body>${media.join('')}${section}</w:body></w:document>`,
  )
  return zipSync(files, { level: 3 })
}
export async function publish(book, { format, steps, all }, raster, onProgress = () => {}) {
  const figs = book.figures.map((fig, i) => ({ fig, no: i + 1 })).filter((x) => all || x.no === book.at + 1)
  const files = {}
  let done = 0
  for (const step of steps) {
    const pages = []
    for (const { no, fig } of figs) {
      const svg = svgFile(fig, step, book)
      const name = tr(filenames[step]) + '-' + String(no).padStart(2, '0') + '-' + familyFor(fig.kind).name
      if (format === 'svg') files[name + '.svg'] = strToU8(svg)
      else {
        const bytes = await raster(svg, book.width)
        if (format === 'docx') pages.push({ no, fig, bytes })
        else files[name + '.png'] = bytes
      }
      onProgress(++done, steps.length * figs.length)
    }
    if (format === 'docx') files[tr('數理插圖-{0}.docx', tr(filenames[step]))] = docx(pages, step, book.width)
  }
  const keys = Object.keys(files)
  if (keys.length === 1)
    return {
      name: keys[0],
      bytes: files[keys[0]],
      mime: {
        docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        svg: 'image/svg+xml',
        png: 'image/png',
      }[format],
    }
  return {
    name: tr('數理插圖-{0}.zip', format),
    bytes: zipSync(files, { level: format === 'svg' ? 6 : 0 }),
    mime: 'application/zip',
  }
}
