import { DiscountProgramQualifier1 } from "./DiscountProgramQualifier1";
import { IncentiveProgramQualifier1 } from "./IncentiveProgramQualifier1";
import { PrePaidProgramQualifier1 } from "./PrePaidProgramQualifier1";
import { ProgramStatusQualifier1 } from "./ProgramStatusQualifier1";

/**
 * ProgramQualifier
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface ProgramQualifier1 {
    /** DiscountProgramQualifier */
    DiscountProgramQualifier?: DiscountProgramQualifier1;
    /** IncentiveProgramQualifier */
    IncentiveProgramQualifier?: IncentiveProgramQualifier1;
    /** PrePaidProgramQualifier */
    PrePaidProgramQualifier?: PrePaidProgramQualifier1;
    /** ProgramStatusQualifier */
    ProgramStatusQualifier?: ProgramStatusQualifier1;
}
