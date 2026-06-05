const nameInput = document.getElementById('nameInput');
const rollInput = document.getElementById('rollInput');
const generateButton = document.getElementById('generateButton');
const message = document.getElementById('message');
const previewName = document.getElementById('previewName');
const previewRoll = document.getElementById('previewRoll');

const coverRows = [
  ['Dept', 'CSE (C)'],
  ['Paper Name', 'Microprocessors & Microcontrollers'],
  ['Paper Code', 'AEI 2205'],
];

const assignmentSections = [
  {
    heading: 'Module 1',
    lines: [
      'i. RISC architecture is used in',
      '(c) PIC16F877',
      'ii. Find the incorrect mnemonics',
      '(a) LDAX C100H',
      'iii. During a memory read machine cycle the CPU fetches',
      '(c) Data itself',
      'iv. I/O write operation is executed when the status signal is',
      '(d) S1 = 1, S0 = 1',
      'v. Instruction cycle of INX is composed with',
      '(b) 6T',
      'vi. ALE is a',
      '(d) Both (a) and (b) are false',
      'vii. Given the following code, after execution of the above code, register B content would be:',
      'L1:    XRA A',
      '       ADD B',
      '       JZ L2',
      '       DCR B',
      '       JMP L1',
      'L2:    RST 1',
      'Answer: (c) 01H',
      'viii. User has no access to register(s) from the following',
      '(a) PC',
    ],
  },
  {
    heading: 'Module 02',
    lines: [
      'i. BSR mode is used to set and reset',
      '(c) PRTC',
      'ii. JNZ 9000H requires 7 clock pulses',
      '(b) If the jump condition is false',
      'iii. TRAP in 8085 microprocessor is a',
      '(c) Both edge and level triggered signal',
      'iv. PSW in 8085 microprocessor indicates',
      '(a) Flag register',
      'v. RST 1 is actually',
      '(d) Software interrupt',
      'vi. To establish communication between two computers or microprocessors',
      '(b) Used in Mode 2',
      'vii. Port address of Port B is 7DH. Port address of the control word register for the particular PPI 8255A IC would be',
      '(c) 7FH',
      'viii. In 8085 microprocessor, at the end of subroutine when the RET instruction is executed, the program control is transferred to the',
      '(c) Memory address stored in stack currently',
    ],
  },
  {
    heading: 'Module 03',
    lines: [
      'i. In 8086 microprocessor, if CS = 3000H, DS = 2000H and IP = 4000H, the 20-bit physical address of the program code is',
      '(c) 31000H',
      'ii. In 8086 microprocessor, the register C is used as',
      '(c) Both a and b',
      'iii. In 8086 microprocessor, the 8-bit data is stored in even memory bank, when',
      '(a) BHE = 0, A0 = 0',
      'iv. In 8086 microprocessor, total number of',
      '(b) Segment register = 4, indexed register = 2',
      'v. In 8086 microprocessor, total number of significant flags are',
      '(c) 9',
      'vi. For 8086 microprocessor, which of the following information is true',
      '(d) Both (a) and (c)',
      "vii. In 8086 microprocessor, 'MOVSB' is",
      '(a) An instruction / program code',
      'viii. Maximum system memory in 8086 microprocessor',
      '(b) 1 MB',
    ],
  },
  {
    heading: 'Module 04',
    lines: [
      'i. In PIC 16F877 microcontroller, number of addressing modes and I/O ports are simultaneously',
      '(c) 4 and 4',
      'ii. Microcontroller 8051 is using',
      '(b) RISC and Harvard Architectures',
      'iii. Microcontroller 8051 has inbuilt memory of',
      '(a) 128 byte RAM',
      'iv. In microcontroller 8051 - MOV A, @R1',
      '(b) Copy data from memory pointed by register R1 to register A',
      "v. In microcontroller 8051, 'MOV R1, 70H' is used to",
      '(a) Copy the immediate data byte 70H to register R1',
      'vi. Microcontroller 8051 has two terminal timers T0, T1',
      '(c) T0 is 8 bit, T1 is 16 bit timers',
      'vii. In microcontroller 8051, Port 0 is alternately used as',
      '(c) Multiplexed Address - Data Bus',
      'viii. The following ALP of microcontroller 8051 indicates:',
      'SETB PSW.3',
      'CLR  PSW.4',
      'MOV  B, R7',
      'CLR  PSW.3',
      'MOV  R1, B',
      'Answer: (d) Byte transfer from R7 of register bank 3 to R1 of register bank 0 via register B.',
    ],
  },
  {
    heading: 'Fill in the Blanks',
    lines: [
      '1. The LDAX is a 1 byte instruction.',
      '2. To reset Accumulator content to 00H we can use a byte instruction like XRA A.',
      '3. In microprocessor 8085, the interrupt requests are disabled by DI.',
      '4. In microprocessor 8085, ALE pin is used to send synchronising signal to its peripheral.',
      '5. RET instruction is used among CALL executions.',
      "6. 'LXI SP, DFFFH' means accessible stack memory address is DFFFH.",
      '7. To set Port A and C of PPI 8255A as input in mode 0, the control word is 98H.',
      '8. Control word 5EH in PPI 8255A indicates Port A input, Port B output, Port C input (Mode 0).',
      '9. BIU in microprocessor 8086 has 6 byte instruction queue.',
      "10. If flag 'D' is set to 1 that means decrement direction for string operation.",
      '11. The maximum 8086 system memory supported in microprocessor 8086 is 1 MB.',
      '12. In microprocessor 8086, the maximum length of each segment is 64 KB.',
      "13. In microcontroller 8051, the instruction 'MOV P2, #0FFH' is setting Port 2 as output port.",
      "14. 'MOV TMOD, #12H' is initialising T2 in timer mode 2 in microcontroller 8051.",
      '15. TCON register in microcontroller 8051 is used to control timer and interrupt functions.',
      '16. DPTR in microcontroller 8051 is a 16 bit data pointer register (DPTR).',
    ],
  },
];

const pageSize = [595.28, 841.89];
const margin = 54;
const bottomMargin = 52;

function setMessage(text, isError = false) {
  message.textContent = text;
  message.classList.toggle('error', isError);
}

function sanitizeFileName(value) {
  return value
    .replace(/[\\/:*?"<>|]/g, '')
    .replace(/\s+/g, '_')
    .slice(0, 80);
}

function wrapText(text, font, size, maxWidth) {
  if (font.widthOfTextAtSize(text, size) <= maxWidth) {
    return [text];
  }

  const words = text.split(/\s+/);
  const lines = [];
  let currentLine = '';

  for (const word of words) {
    const testLine = currentLine ? `${currentLine} ${word}` : word;

    if (font.widthOfTextAtSize(testLine, size) <= maxWidth) {
      currentLine = testLine;
      continue;
    }

    if (currentLine) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      lines.push(word);
    }
  }

  if (currentLine) {
    lines.push(currentLine);
  }

  return lines.length ? lines : [''];
}

function drawPageNumber(page, font, pageNumber) {
  const text = String(pageNumber);
  const textWidth = font.widthOfTextAtSize(text, 9);
  page.drawText(text, {
    x: (page.getWidth() - textWidth) / 2,
    y: 24,
    size: 9,
    font,
    color: PDFLib.rgb(0.35, 0.35, 0.35),
  });
}

function drawCover(page, fonts, name, roll) {
  const { bold, regular } = fonts;
  const pageWidth = page.getWidth();
  let y = page.getHeight() - 72;

  const title = 'Assignment: 02';
  page.drawText(title, {
    x: (pageWidth - bold.widthOfTextAtSize(title, 18)) / 2,
    y,
    size: 18,
    font: bold,
    color: PDFLib.rgb(0.05, 0.05, 0.05),
  });

  y -= 44;
  const tableX = 90;
  const tableWidth = pageWidth - tableX * 2;
  const labelWidth = 128;
  const rowHeight = 30;
  const rows = [
    ['Name', name],
    coverRows[0],
    ['Roll No', roll],
    coverRows[1],
    coverRows[2],
  ];

  page.drawRectangle({
    x: tableX,
    y: y - rows.length * rowHeight,
    width: tableWidth,
    height: rows.length * rowHeight,
    borderColor: PDFLib.rgb(0, 0, 0),
    borderWidth: 1,
  });

  for (let i = 0; i <= rows.length; i += 1) {
    const lineY = y - i * rowHeight;
    page.drawLine({
      start: { x: tableX, y: lineY },
      end: { x: tableX + tableWidth, y: lineY },
      thickness: 1,
      color: PDFLib.rgb(0, 0, 0),
    });
  }

  page.drawLine({
    start: { x: tableX + labelWidth, y },
    end: { x: tableX + labelWidth, y: y - rows.length * rowHeight },
    thickness: 1,
    color: PDFLib.rgb(0, 0, 0),
  });

  rows.forEach((row, index) => {
    const rowY = y - index * rowHeight - 20;
    page.drawText(row[0], {
      x: tableX + 12,
      y: rowY,
      size: 11,
      font: bold,
      color: PDFLib.rgb(0.05, 0.05, 0.05),
    });
    page.drawText(row[1], {
      x: tableX + labelWidth + 12,
      y: rowY,
      size: 11,
      font: regular,
      color: PDFLib.rgb(0.05, 0.05, 0.05),
    });
  });

  return y - rows.length * rowHeight - 42;
}

function drawLine(page, text, x, y, options) {
  const wrapped = wrapText(text, options.font, options.size, options.maxWidth);
  let nextY = y;

  for (const line of wrapped) {
    page.drawText(line, {
      x,
      y: nextY,
      size: options.size,
      font: options.font,
      color: PDFLib.rgb(0.05, 0.05, 0.05),
    });
    nextY -= options.lineHeight;
  }

  return nextY;
}

function addContentPages(pdfDoc, fonts, startPage, startY) {
  const { bold, regular } = fonts;
  let page = startPage;
  let y = startY;
  let pageNumber = 1;
  const textX = margin;
  const maxWidth = page.getWidth() - margin * 2;

  function ensureSpace(requiredHeight) {
    if (y - requiredHeight >= bottomMargin) {
      return;
    }

    drawPageNumber(page, regular, pageNumber);
    page = pdfDoc.addPage(pageSize);
    pageNumber += 1;
    y = page.getHeight() - margin;
  }

  for (const section of assignmentSections) {
    ensureSpace(34);
    page.drawText(section.heading, {
      x: textX,
      y,
      size: 13,
      font: bold,
      color: PDFLib.rgb(0.05, 0.05, 0.05),
    });
    y -= 24;

    for (const line of section.lines) {
      const wrappedLineCount = wrapText(line, regular, 10.5, maxWidth).length;
      ensureSpace(wrappedLineCount * 14 + 3);
      y = drawLine(page, line, textX, y, {
        font: regular,
        size: 10.5,
        lineHeight: 14,
        maxWidth,
      });
      y -= 3;
    }

    y -= 10;
  }

  drawPageNumber(page, regular, pageNumber);
}

function updatePreview() {
  previewName.textContent = nameInput.value.trim() || 'Student Name';
  previewRoll.textContent = rollInput.value.trim() || 'Roll Number';
}

async function generatePdf() {
  const name = nameInput.value.trim();
  const roll = rollInput.value.trim();

  if (!name) {
    setMessage('Please enter a name.', true);
    return;
  }

  if (!roll) {
    setMessage('Please enter a roll number.', true);
    return;
  }

  try {
    setMessage('Generating PDF...');

    const pdfDoc = await PDFLib.PDFDocument.create();
    const regular = await pdfDoc.embedFont(PDFLib.StandardFonts.Helvetica);
    const bold = await pdfDoc.embedFont(PDFLib.StandardFonts.HelveticaBold);
    const firstPage = pdfDoc.addPage(pageSize);
    const startY = drawCover(firstPage, { regular, bold }, name, roll);

    addContentPages(pdfDoc, { regular, bold }, firstPage, startY);

    const pdfBytes = await pdfDoc.save();
    const blob = new Blob([pdfBytes], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    const fileName = sanitizeFileName(`${name}_${roll}_Assignment_2`) || 'Assignment_2';

    anchor.href = url;
    anchor.download = `${fileName}.pdf`;
    anchor.click();
    URL.revokeObjectURL(url);

    setMessage('PDF generated successfully.');
  } catch (error) {
    console.error(error);
    setMessage('Error generating PDF. Please use English letters and numbers.', true);
  }
}

nameInput.addEventListener('input', updatePreview);
rollInput.addEventListener('input', updatePreview);
generateButton.addEventListener('click', generatePdf);
updatePreview();
