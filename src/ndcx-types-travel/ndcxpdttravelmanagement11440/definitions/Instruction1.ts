import { ClassOfServiceUpgrade1 } from "./ClassOfServiceUpgrade1";
import { FreeFormTextInstruction1 } from "./FreeFormTextInstruction1";

/** Instruction */
export interface Instruction1 {
    /** ClassOfServiceUpgrade */
    ClassOfServiceUpgrade?: ClassOfServiceUpgrade1;
    /** FreeFormTextInstruction */
    FreeFormTextInstruction?: FreeFormTextInstruction1;
    /** IATA_CodeType|xs:string|pattern */
    SpecialBookingInstruction?: string;
}
