import { DiscountProgramQualifier2 } from "./DiscountProgramQualifier2";
import { IncentiveProgramQualifier2 } from "./IncentiveProgramQualifier2";
import { PrePaidProgramQualifier2 } from "./PrePaidProgramQualifier2";
import { ProgramStatusQualifier2 } from "./ProgramStatusQualifier2";

/**
 * ProgramQualifier
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface ProgramQualifier2 {
    /** DiscountProgramQualifier */
    DiscountProgramQualifier?: DiscountProgramQualifier2;
    /** IncentiveProgramQualifier */
    IncentiveProgramQualifier?: IncentiveProgramQualifier2;
    /** PrePaidProgramQualifier */
    PrePaidProgramQualifier?: PrePaidProgramQualifier2;
    /** ProgramStatusQualifier */
    ProgramStatusQualifier?: ProgramStatusQualifier2;
}
