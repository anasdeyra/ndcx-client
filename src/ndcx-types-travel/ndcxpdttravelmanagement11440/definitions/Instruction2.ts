import { ClassOfServiceUpgrade2 } from "./ClassOfServiceUpgrade2";
import { FreeFormTextInstruction2 } from "./FreeFormTextInstruction2";

/** Instruction */
export interface Instruction2 {
    /** ClassOfServiceUpgrade */
    ClassOfServiceUpgrade?: ClassOfServiceUpgrade2;
    /** FreeFormTextInstruction */
    FreeFormTextInstruction?: FreeFormTextInstruction2;
    /** IATA_CodeType|xs:string|pattern */
    SpecialBookingInstruction?: string;
}
