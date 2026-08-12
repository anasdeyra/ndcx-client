import { ClassOfServiceUpgrade3 } from "./ClassOfServiceUpgrade3";
import { FreeFormTextInstruction3 } from "./FreeFormTextInstruction3";

/** Instruction */
export interface Instruction3 {
    /** ClassOfServiceUpgrade */
    ClassOfServiceUpgrade?: ClassOfServiceUpgrade3;
    /** FreeFormTextInstruction */
    FreeFormTextInstruction?: FreeFormTextInstruction3;
    /** IATA_CodeType|xs:string|pattern */
    SpecialBookingInstruction?: string;
}
