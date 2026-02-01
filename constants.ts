
import { Timetable } from './types';

export const TIMETABLE_DATA: Timetable = {
  1: [
    { start: "08:50", end: "10:00", code: "MAE121B", name: "Essential Math", teacher: "Mr Bloomer", room: "Z2.26", type: "P1" },
    { start: "10:00", end: "11:10", code: "VIT121A", name: "Cert III IT", teacher: "Mrs Holcroft", room: "Z1.18", type: "P2" },
    { start: "11:10", end: "11:45", code: "LCH", name: "Lunch Break", teacher: "-", room: "Courtyard", type: "LCH" },
    { start: "11:45", end: "12:55", code: "VBU121B", name: "Cert III Business", teacher: "Mr Melville", room: "B05", type: "P3" },
    { start: "12:55", end: "13:25", code: "AT", name: "Lunch", teacher: "Break", room: "-", type: "AT" },
    { start: "13:25", end: "14:35", code: "ISK121B", name: "Industrial Tech", teacher: "Mr Palmer", room: "D04", type: "P4" }
  ],
  2: [
    { start: "08:50", end: "10:00", code: "ISK121B", name: "Industrial Tech", teacher: "Mr Palmer", room: "D04", type: "P1" },
    { start: "10:00", end: "11:10", code: "AVI121A", name: "Cert III Aviation", teacher: "Mr Jones", room: "Z1.14", type: "P2" },
    { start: "11:10", end: "11:45", code: "LCH", name: "Lunch", teacher: "-", room: "-", type: "LCH" },
    { start: "11:45", end: "12:55", code: "VIT121A", name: "Cert III IT", teacher: "Mrs Holcroft", room: "Z1.18", type: "P3" },
    { start: "12:55", end: "13:25", code: "AT", name: "Lunch", teacher: "-", room: "-", type: "AT" },
    { start: "13:25", end: "14:35", code: "ENE121F", name: "Essential English", teacher: "Miss McRae", room: "N03", type: "P4" }
  ],
  3: [
    { start: "08:50", end: "10:00", code: "VIT121A", name: "Cert III IT", teacher: "Mrs Holcroft", room: "Z1.18", type: "P1" },
    { start: "10:00", end: "11:10", code: "ENE121F", name: "Essential English", teacher: "Miss McRae", room: "N03", type: "P2" },
    { start: "11:10", end: "11:45", code: "LCH", name: "Lunch", teacher: "-", room: "-", type: "LCH" },
    { start: "11:45", end: "12:55", code: "MAE121B", name: "Essential Math", teacher: "Mr Bloomer", room: "Z2.26", type: "P3" },
    { start: "12:55", end: "13:25", code: "AT", name: "Lunch", teacher: "-", room: "-", type: "AT" },
    { start: "13:25", end: "14:35", code: "VBU121B", name: "Cert III Business", teacher: "Mr Melville", room: "B05", type: "P4" }
  ],
  4: [
    { start: "07:30", end: "08:40", code: "Staff", name: "Staff Clb", teacher: "-", room: "-", type: "Staff" },
    { start: "08:50", end: "10:00", code: "ENE121F", name: "Essential English", teacher: "Miss McRae", room: "N03", type: "P1" },
    { start: "10:00", end: "11:10", code: "VBU121B", name: "Cert III Business", teacher: "Mr Melville", room: "B05", type: "P2" },
    { start: "11:10", end: "11:45", code: "LCH", name: "Lunch", teacher: "-", room: "-", type: "LCH" },
    { start: "11:45", end: "12:55", code: "ISK121B", name: "Industrial Tech", teacher: "Mr Palmer", room: "TTC2", type: "P3" },
    { start: "12:55", end: "13:25", code: "AT", name: "Lunch", teacher: "-", room: "-", type: "AT" },
    { start: "13:25", end: "14:35", code: "MAE121B", name: "Essential Math", teacher: "Mr Bloomer", room: "Z2.26", type: "P4" }
  ],
  5: [
    { start: "08:50", end: "10:00", code: "AVI121A", name: "Cert III Aviation", teacher: "Mr Jones", room: "Z1.14", type: "P1" },
    { start: "10:00", end: "11:10", code: "AVI121A", name: "Cert III Aviation", teacher: "Mr Jones", room: "Z1.14", type: "P2" },
    { start: "11:10", end: "11:45", code: "LCH", name: "Lunch", teacher: "-", room: "-", type: "LCH" }
  ]
};

export const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
