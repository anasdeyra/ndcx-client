import { ClassOfServiceUpgrade } from "./ClassOfServiceUpgrade";
import { FreeFormTextInstruction } from "./FreeFormTextInstruction";

/** Instruction */
export interface Instruction {
    /** ClassOfServiceUpgrade */
    ClassOfServiceUpgrade?: ClassOfServiceUpgrade;
    /** FreeFormTextInstruction */
    FreeFormTextInstruction?: FreeFormTextInstruction;
    /** IATA_CodeType|xsd:string|pattern */
    SpecialBookingInstruction?: string;
}
