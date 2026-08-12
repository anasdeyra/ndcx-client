import { DiscountProgramQualifier3 } from "./DiscountProgramQualifier3";
import { IncentiveProgramQualifier3 } from "./IncentiveProgramQualifier3";
import { PrePaidProgramQualifier3 } from "./PrePaidProgramQualifier3";
import { ProgramStatusQualifier3 } from "./ProgramStatusQualifier3";

/**
 * ProgramQualifier
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface ProgramQualifier3 {
    /** DiscountProgramQualifier */
    DiscountProgramQualifier?: DiscountProgramQualifier3;
    /** IncentiveProgramQualifier */
    IncentiveProgramQualifier?: IncentiveProgramQualifier3;
    /** PrePaidProgramQualifier */
    PrePaidProgramQualifier?: PrePaidProgramQualifier3;
    /** ProgramStatusQualifier */
    ProgramStatusQualifier?: ProgramStatusQualifier3;
}
