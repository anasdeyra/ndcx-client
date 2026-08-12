import { Program } from "./Program";
import { TierLevel } from "./TierLevel";
import { AccrualType } from "./AccrualType";

/**
 * programDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface ProgramDetails {
    /** program */
    program?: Program;
    /** tierLevel[] */
    tierLevel?: Array<TierLevel>;
    /** accrualType[] */
    accrualType?: Array<AccrualType>;
}
