export interface ParsedSubComponent {
  index: number;
  value: string;
}

export interface ParsedComponent {
  index: number;
  value: string;
  hasSubComponents: boolean;
  subComponents: ParsedSubComponent[];
}

export interface ParsedRepetition {
  index: number;
  rawValue: string;
  components: ParsedComponent[];
}

export interface ParsedField {
  index: number;
  path: string;
  label: string;
  rawValue: string;
  hasRepetitions: boolean;
  repetitions: ParsedRepetition[];
  components: ParsedComponent[];
  isPhiSensitive: boolean;
}

export interface ParsedSegment {
  lineNumber: number;
  name: string;
  description: string;
  color: string;
  fields: ParsedField[];
}

export interface ParsedHl7Result {
  segments: ParsedSegment[];
  fieldSep: string;
  compSep: string;
  repSep: string;
  escapeChar: string;
  subCompSep: string;
  messageType: string;
  controlId: string;
  version: string;
  sendingApp: string;
  sendingFacility: string;
  receivingApp: string;
  receivingFacility: string;
}

const SEGMENT_META: Record<string, { desc: string; color: string }> = {
  MSH: { desc: 'Message Header', color: '#ffe600' },
  EVN: { desc: 'Event Type', color: '#ff7a00' },
  PID: { desc: 'Patient Identification', color: '#ff2e7e' },
  PD1: { desc: 'Patient Additional Demographics', color: '#ff2e7e' },
  NK1: { desc: 'Next of Kin / Associated Parties', color: '#ff6b9d' },
  PV1: { desc: 'Patient Visit', color: '#00e5ff' },
  PV2: { desc: 'Patient Visit — Additional Info', color: '#00e5ff' },
  ORC: { desc: 'Common Order', color: '#9d4edd' },
  OBR: { desc: 'Observation Request', color: '#8b2cf5' },
  OBX: { desc: 'Observation / Result', color: '#b8ff00' },
  NTE: { desc: 'Notes and Comments', color: '#ffd166' },
  AL1: { desc: 'Patient Allergy Information', color: '#ff4d4d' },
  DG1: { desc: 'Diagnosis', color: '#ff9f1c' },
  IN1: { desc: 'Insurance', color: '#4cc9f0' },
  SCH: { desc: 'Scheduling Activity Information', color: '#06d6a0' },
  AIL: { desc: 'Location Resource (Scheduling)', color: '#06d6a0' },
  AIP: { desc: 'Personnel Resource (Scheduling)', color: '#06d6a0' },
  MSA: { desc: 'Message Acknowledgment', color: '#b8ff00' },
  ERR: { desc: 'Error', color: '#ff2e2e' },
};

const FIELD_LABELS: Record<string, Record<number, string>> = {
  MSH: {
    1: 'Field Separator',
    2: 'Encoding Characters',
    3: 'Sending Application',
    4: 'Sending Facility',
    5: 'Receiving Application',
    6: 'Receiving Facility',
    7: 'Date/Time of Message',
    8: 'Security',
    9: 'Message Type',
    10: 'Message Control ID',
    11: 'Processing ID',
    12: 'Version ID',
    15: 'Accept Acknowledgment Type',
    16: 'Application Acknowledgment Type',
    17: 'Country Code',
    18: 'Character Set',
  },
  EVN: {
    1: 'Event Type Code',
    2: 'Recorded Date/Time',
    3: 'Date/Time Planned Event',
    4: 'Event Reason Code',
    5: 'Operator ID',
    6: 'Event Occurred',
  },
  PID: {
    1: 'Set ID — PID',
    2: 'Patient ID (External)',
    3: 'Patient Identifier List (MRN)',
    4: 'Alternate Patient ID',
    5: 'Patient Name',
    6: 'Mother’s Maiden Name',
    7: 'Date/Time of Birth',
    8: 'Administrative Sex',
    9: 'Patient Alias',
    10: 'Race',
    11: 'Patient Address',
    12: 'County Code',
    13: 'Phone Number — Home',
    14: 'Phone Number — Business',
    15: 'Primary Language',
    16: 'Marital Status',
    17: 'Religion',
    18: 'Patient Account Number',
    19: 'SSN Number — Patient',
  },
  NK1: {
    1: 'Set ID — NK1',
    2: 'Name',
    3: 'Relationship',
    4: 'Address',
    5: 'Phone Number',
  },
  PV1: {
    1: 'Set ID — PV1',
    2: 'Patient Class',
    3: 'Assigned Patient Location',
    4: 'Admission Type',
    7: 'Attending Doctor',
    8: 'Referring Doctor',
    9: 'Consulting Doctor',
    10: 'Hospital Service',
    14: 'Admit Source',
    18: 'Patient Type',
    19: 'Visit Number',
    44: 'Admit Date/Time',
    45: 'Discharge Date/Time',
  },
  ORC: {
    1: 'Order Control',
    2: 'Placer Order Number',
    3: 'Filler Order Number',
    5: 'Order Status',
    9: 'Date/Time of Transaction',
    12: 'Ordering Provider',
  },
  OBR: {
    1: 'Set ID — OBR',
    2: 'Placer Order Number',
    3: 'Filler Order Number',
    4: 'Universal Service Identifier',
    6: 'Requested Date/Time',
    7: 'Observation Date/Time',
    16: 'Ordering Provider',
    22: 'Results Rpt/Status Chng — Date/Time',
    24: 'Diagnostic Serv Sect ID',
    25: 'Result Status',
  },
  OBX: {
    1: 'Set ID — OBX',
    2: 'Value Type',
    3: 'Observation Identifier',
    4: 'Observation Sub-ID',
    5: 'Observation Value',
    6: 'Units',
    7: 'References Range',
    8: 'Abnormal Flags',
    11: 'Observation Result Status',
    14: 'Date/Time of the Observation',
  },
  AL1: {
    1: 'Set ID — AL1',
    2: 'Allergen Type Code',
    3: 'Allergen Code / Description',
    4: 'Allergy Severity Code',
    5: 'Allergy Reaction Code',
    6: 'Identification Date',
  },
  DG1: {
    1: 'Set ID — DG1',
    2: 'Diagnosis Coding Method',
    3: 'Diagnosis Code',
    4: 'Diagnosis Description',
    5: 'Diagnosis Date/Time',
    6: 'Diagnosis Type',
  },
  IN1: {
    1: 'Set ID — IN1',
    2: 'Insurance Plan ID',
    3: 'Insurance Company ID',
    4: 'Insurance Company Name',
    16: 'Name of Insured',
    36: 'Policy Number',
  },
  SCH: {
    1: 'Placer Appointment ID',
    2: 'Filler Appointment ID',
    6: 'Event Reason',
    7: 'Appointment Reason',
    8: 'Appointment Type',
    9: 'Appointment Duration',
    11: 'Appointment Timing Quantity',
    25: 'Filler Status Code',
  },
  MSA: {
    1: 'Acknowledgment Code',
    2: 'Message Control ID',
    3: 'Text Message',
  },
};

const PHI_FIELDS: Record<string, Set<number>> = {
  PID: new Set([2, 3, 4, 5, 6, 7, 9, 11, 13, 14, 18, 19]),
  NK1: new Set([2, 4, 5]),
  IN1: new Set([16, 36]),
};

export const HL7_SAMPLES: { id: string; label: string; message: string }[] = [
  {
    id: 'adt',
    label: 'ADT^A01 (Admit + Repetitions)',
    message: [
      'MSH|^~\\&|TPRO_SCRIBE|DUBLIN_HOSP|EPIC_PAS|HSE_IRELAND|20261224103000||ADT^A01|MSG-2026-001|P|2.5',
      'EVN|A01|20261224103000',
      'PID|1||MRN900421^^^HOSP&2.16.840.1.113883&ISO^MR~IHI-8839201^^^HSE&IE-OID&ISO^NI||STARK^TONY^EDWARD||19700529|M|||10880 MALIBU POINT^^DUBLIN^^D02^IE||+353-1-555-0199^PRN^PH~+353-87-555-0144^PRN^CP|||M||ACC-77821',
      'PV1|1|I|WARD4B^402^A^DUBLIN_HOSP||||DR901^STRANGE^STEPHEN^^^DR|||CARD||||1|||DR901^STRANGE^STEPHEN||VIS-88410|||||||||||||||||||||||||20261224101500',
      'AL1|1|DA|PENICILLIN^Penicillin G|SV|Anaphylaxis~Hives',
      'DG1|1|ICD10|I20.9^Angina pectoris, unspecified^I10||20261224102000|A',
    ].join('\n'),
  },
  {
    id: 'oru',
    label: 'ORU^R01 (Lab Result)',
    message: [
      'MSH|^~\\&|LAB_CORE|NHS_TRUST|EMIS_EHR|UK_NHS|20261224111500||ORU^R01|LAB-99421|P|2.5.1',
      'PID|1||NHS-4857773456^^^NHS^NH||PARKER^PETER^B||20010810|M|||20 INGRAM ST^^LONDON^^SW1A^UK',
      'OBR|1|ORD-5510|FIL-8821|24323-8^Comprehensive Metabolic Panel^LN|||20261224110000|||||||||DR402^BANNER^BRUCE^^^DR||||||20261224111400|||F',
      'OBX|1|NM|2345-7^Glucose [Mass/volume] in Serum^LN||142|mg/dL|70-99|H|||F|||20261224111000',
      'OBX|2|NM|718-7^Hemoglobin [Mass/volume] in Blood^LN||14.8|g/dL|13.5-17.5|N|||F|||20261224111000',
      'NTE|1|L|Elevated post-prandial glucose; correlate clinically.',
    ].join('\n'),
  },
  {
    id: 'orm',
    label: 'ORM^O01 (Order)',
    message: [
      'MSH|^~\\&|TRAKCARE|SYDNEY_HOSP|ENVISION_RIS|AU_HEALTH|20261224120000||ORM^O01|ORD-77123|P|2.4',
      'PID|1||AU-884210^^^SYD^MR||PRINCE^DIANA||19840322|F|||42 HARBOUR RD^^SYDNEY^NSW^2000^AU',
      'PV1|1|O|RAD_CLINIC^1^1||||DR210^WAYNE^BRUCE^^^DR',
      'ORC|NW|PLC-9081|FIL-9081||SC||||20261224120000|||DR210^WAYNE^BRUCE^^^DR',
      'OBR|1|PLC-9081|FIL-9081|71046^Chest X-Ray 2 Views^CPT|||20261224123000|||||||||DR210^WAYNE^BRUCE^^^DR',
    ].join('\n'),
  },
  {
    id: 'siu',
    label: 'SIU^S12 (Schedule)',
    message: [
      'MSH|^~\\&|PAS_BOOKING|CORK_CLINIC|TPRO_AMBIENT|HSE_IE|20261224140000||SIU^S12|SCH-3319|P|2.5',
      'SCH|APT-7710|FIL-7710||||FOLLOWUP^Cardiology Follow-up|ROUTINE|OFFICE|30|MIN|^^^20261228093000^20261228100000||||||||||||||BOOKED',
      'PID|1||IE-661209^^^HSE^MR||KENT^CLARK||19860618|M|||1938 SULLIVAN LN^^CORK^^T12^IE',
      'AIL|1||CARDIO_RM3^Cardiology Room 3',
      'AIP|1||DR901^STRANGE^STEPHEN^^^DR|ATTENDING',
    ].join('\n'),
  },
];

function parseFieldValue(
  val: string,
  compSep: string,
  repSep: string,
  subCompSep: string,
  isEncodingField: boolean
): {
  hasRepetitions: boolean;
  repetitions: ParsedRepetition[];
  components: ParsedComponent[];
} {
  if (isEncodingField) {
    const single: ParsedComponent[] = [
      {
        index: 1,
        value: val,
        hasSubComponents: false,
        subComponents: [{ index: 1, value: val }],
      },
    ];
    return {
      hasRepetitions: false,
      repetitions: [{ index: 1, rawValue: val, components: single }],
      components: single,
    };
  }

  const rawReps = val.split(repSep);
  const hasRepetitions = rawReps.length > 1;
  const repetitions: ParsedRepetition[] = rawReps.map((repVal, ri) => ({
    index: ri + 1,
    rawValue: repVal,
    components: repVal.split(compSep).map((c, ci) => {
      const subs = c.split(subCompSep);
      return {
        index: ci + 1,
        value: c,
        hasSubComponents: subs.length > 1,
        subComponents: subs.map((sv, si) => ({ index: si + 1, value: sv })),
      };
    }),
  }));

  return {
    hasRepetitions,
    repetitions,
    components: repetitions[0]?.components || [],
  };
}

export function parseHl7Message(raw: string): ParsedHl7Result {
  const lines = raw
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  let fieldSep = '|';
  let compSep = '^';
  let repSep = '~';
  let escapeChar = '\\';
  let subCompSep = '&';

  const mshLine = lines.find((l) => l.startsWith('MSH'));
  if (mshLine && mshLine.length >= 8) {
    fieldSep = mshLine[3] || '|';
    const enc = mshLine.slice(4, 8);
    compSep = enc[0] || '^';
    repSep = enc[1] || '~';
    escapeChar = enc[2] || '\\';
    subCompSep = enc[3] || '&';
  }

  let messageType = 'UNKNOWN';
  let controlId = '';
  let version = '';
  let sendingApp = '';
  let sendingFacility = '';
  let receivingApp = '';
  let receivingFacility = '';

  const segments: ParsedSegment[] = lines.map((line, lineIdx) => {
    const rawParts = line.split(fieldSep);
    const segName = (rawParts[0] || 'UNK').toUpperCase();
    const meta = SEGMENT_META[segName] || {
      desc: segName.startsWith('Z') ? 'Custom Z-Segment' : 'HL7 Segment',
      color: '#cbd5e1',
    };
    const labels = FIELD_LABELS[segName] || {};
    const phiSet = PHI_FIELDS[segName] || new Set<number>();

    const fields: ParsedField[] = [];

    if (segName === 'MSH') {
      fields.push({
        index: 1,
        path: 'MSH-1',
        label: labels[1] || 'Field Separator',
        rawValue: fieldSep,
        hasRepetitions: false,
        repetitions: [
          {
            index: 1,
            rawValue: fieldSep,
            components: [
              {
                index: 1,
                value: fieldSep,
                hasSubComponents: false,
                subComponents: [{ index: 1, value: fieldSep }],
              },
            ],
          },
        ],
        components: [
          {
            index: 1,
            value: fieldSep,
            hasSubComponents: false,
            subComponents: [{ index: 1, value: fieldSep }],
          },
        ],
        isPhiSensitive: false,
      });

      for (let i = 1; i < rawParts.length; i++) {
        const fieldNum = i + 1;
        const val = rawParts[i];
        if (!val && fieldNum > 12) continue;

        if (fieldNum === 3) sendingApp = val;
        if (fieldNum === 4) sendingFacility = val;
        if (fieldNum === 5) receivingApp = val;
        if (fieldNum === 6) receivingFacility = val;
        if (fieldNum === 9) messageType = val;
        if (fieldNum === 10) controlId = val;
        if (fieldNum === 12) version = val;

        if (val !== '') {
          const parsedVal = parseFieldValue(val, compSep, repSep, subCompSep, fieldNum === 2);
          fields.push({
            index: fieldNum,
            path: `MSH-${fieldNum}`,
            label: labels[fieldNum] || `Field ${fieldNum}`,
            rawValue: val,
            ...parsedVal,
            isPhiSensitive: false,
          });
        }
      }
    } else {
      for (let i = 1; i < rawParts.length; i++) {
        const val = rawParts[i];
        if (val === '') continue;
        const parsedVal = parseFieldValue(val, compSep, repSep, subCompSep, false);
        fields.push({
          index: i,
          path: `${segName}-${i}`,
          label: labels[i] || `Field ${i}`,
          rawValue: val,
          ...parsedVal,
          isPhiSensitive: phiSet.has(i),
        });
      }
    }

    return {
      lineNumber: lineIdx + 1,
      name: segName,
      description: meta.desc,
      color: meta.color,
      fields,
    };
  });

  return {
    segments,
    fieldSep,
    compSep,
    repSep,
    escapeChar,
    subCompSep,
    messageType,
    controlId,
    version,
    sendingApp,
    sendingFacility,
    receivingApp,
    receivingFacility,
  };
}

export function maskPhiInHl7(raw: string): string {
  const lines = raw.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');
  const mshLine = lines.find((l) => l.startsWith('MSH'));
  const sep = mshLine && mshLine.length > 3 ? mshLine[3] : '|';

  return lines
    .map((line) => {
      if (!line.trim()) return line;
      const parts = line.split(sep);
      const seg = parts[0]?.toUpperCase();

      if (seg === 'PID') {
        if (parts[2]) parts[2] = 'REDACTED-EXT';
        if (parts[3]) parts[3] = 'MRN-REDACTED^^^SYNTH^MR';
        if (parts[4]) parts[4] = 'ALT-REDACTED';
        if (parts[5]) parts[5] = 'DOE^JANE^SYNTHETIC';
        if (parts[6]) parts[6] = 'REDACTED';
        if (parts[7]) parts[7] = '19800101';
        if (parts[11]) parts[11] = '123 PRIVACY LANE^^ANONYMIZED^^00000';
        if (parts[13]) parts[13] = '+00-000-000-0000';
        if (parts[14]) parts[14] = '+00-000-000-0000';
        if (parts[18]) parts[18] = 'ACC-REDACTED';
        if (parts[19]) parts[19] = '000-00-0000';
      } else if (seg === 'NK1') {
        if (parts[2]) parts[2] = 'KIN^REDACTED';
        if (parts[4]) parts[4] = 'REDACTED ADDRESS';
        if (parts[5]) parts[5] = '+00-000-000-0000';
      } else if (seg === 'IN1') {
        if (parts[16]) parts[16] = 'INSURED^REDACTED';
        if (parts[36]) parts[36] = 'POL-REDACTED';
      }
      return parts.join(sep);
    })
    .join('\n');
}

export function buildFhirR4Preview(parsed: ParsedHl7Result): Record<string, unknown> {
  const entries: Record<string, unknown>[] = [];
  const pid = parsed.segments.find((s) => s.name === 'PID');
  const pv1 = parsed.segments.find((s) => s.name === 'PV1');
  const obxList = parsed.segments.filter((s) => s.name === 'OBX');
  const al1List = parsed.segments.filter((s) => s.name === 'AL1');

  const getField = (seg: ParsedSegment | undefined, idx: number) =>
    seg?.fields.find((f) => f.index === idx);

  if (pid) {
    const idField = getField(pid, 3);
    const nameField = getField(pid, 5);
    const dobField = getField(pid, 7);
    const sexField = getField(pid, 8);
    const dobRaw = dobField?.rawValue || '';
    const birthDate =
      dobRaw.length >= 8
        ? `${dobRaw.slice(0, 4)}-${dobRaw.slice(4, 6)}-${dobRaw.slice(6, 8)}`
        : undefined;
    const genderMap: Record<string, string> = {
      M: 'male',
      F: 'female',
      O: 'other',
      U: 'unknown',
    };

    entries.push({
      resource: {
        resourceType: 'Patient',
        id: idField?.components[0]?.value || 'patient-1',
        identifier: idField
          ? idField.repetitions.map((rep) => ({
              value: rep.components[0]?.value,
              system: rep.components[3]?.value
                ? `urn:hl7:${rep.components[3].value.toLowerCase()}`
                : 'urn:hl7:mrn',
            }))
          : undefined,
        name: nameField
          ? [
              {
                family: nameField.components[0]?.value || undefined,
                given: nameField.components
                  .slice(1)
                  .map((c) => c.value)
                  .filter(Boolean),
              },
            ]
          : undefined,
        gender: genderMap[(sexField?.rawValue || '').toUpperCase()] || 'unknown',
        birthDate,
      },
    });
  }

  if (pv1) {
    const classField = getField(pv1, 2);
    const locField = getField(pv1, 3);
    const visitField = getField(pv1, 19);
    entries.push({
      resource: {
        resourceType: 'Encounter',
        id: visitField?.components[0]?.value || 'encounter-1',
        status: 'in-progress',
        class: { code: classField?.rawValue || 'IMP' },
        location: locField
          ? [{ location: { display: locField.rawValue.replace(/\^+/g, ' / ') } }]
          : undefined,
      },
    });
  }

  obxList.forEach((obx, idx) => {
    const codeField = getField(obx, 3);
    const valField = getField(obx, 5);
    const unitField = getField(obx, 6);
    const flagField = getField(obx, 8);
    const numVal = Number(valField?.rawValue);
    entries.push({
      resource: {
        resourceType: 'Observation',
        id: `obs-${idx + 1}`,
        status: 'final',
        code: {
          coding: [
            {
              code: codeField?.components[0]?.value || 'unknown',
              display: codeField?.components[1]?.value || codeField?.rawValue || 'Observation',
            },
          ],
        },
        ...(Number.isFinite(numVal) && valField?.rawValue !== ''
          ? {
              valueQuantity: {
                value: numVal,
                unit: unitField?.rawValue || undefined,
              },
            }
          : { valueString: valField?.rawValue || '' }),
        interpretation: flagField?.rawValue
          ? [{ text: flagField.rawValue }]
          : undefined,
      },
    });
  });

  al1List.forEach((al1, idx) => {
    const allergen = getField(al1, 3);
    const reaction = getField(al1, 5);
    entries.push({
      resource: {
        resourceType: 'AllergyIntolerance',
        id: `allergy-${idx + 1}`,
        code: {
          text: allergen?.components[1]?.value || allergen?.rawValue || 'Allergen',
        },
        reaction: reaction
          ? reaction.repetitions.map((rep) => ({
              manifestation: [{ text: rep.rawValue }],
            }))
          : undefined,
      },
    });
  });

  return {
    resourceType: 'Bundle',
    type: 'transaction',
    meta: {
      source: parsed.sendingApp || 'HL7v2-Inspector',
      tag: [{ code: parsed.messageType || 'HL7v2' }],
    },
    entry: entries,
  };
}

export function buildHl7Ack(parsed: ParsedHl7Result): string {
  const now = new Date();
  const ts =
    now.getFullYear().toString() +
    String(now.getMonth() + 1).padStart(2, '0') +
    String(now.getDate()).padStart(2, '0') +
    String(now.getHours()).padStart(2, '0') +
    String(now.getMinutes()).padStart(2, '0') +
    String(now.getSeconds()).padStart(2, '0');
  const sep = parsed.fieldSep || '|';
  const enc = `${parsed.compSep}${parsed.repSep}${parsed.escapeChar}${parsed.subCompSep}`;
  return [
    `MSH${sep}${enc}${sep}${parsed.receivingApp || 'VIBIN_MIRTH'}${sep}${parsed.receivingFacility || 'BLR'}${sep}${parsed.sendingApp || 'SENDER'}${sep}${parsed.sendingFacility || 'HOSP'}${sep}${ts}${sep}${sep}ACK${sep}ACK-${parsed.controlId || '001'}${sep}P${sep}${parsed.version || '2.5'}`,
    `MSA${sep}AA${sep}${parsed.controlId || '001'}${sep}Message accepted cleanly in browser memory (0 bytes stored)`,
  ].join('\n');
}
