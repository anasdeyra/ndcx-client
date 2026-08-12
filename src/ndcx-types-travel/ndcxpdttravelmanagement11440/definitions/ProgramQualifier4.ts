import { DiscountProgramQualifier4 } from "./DiscountProgramQualifier4";
import { IncentiveProgramQualifier4 } from "./IncentiveProgramQualifier4";
import { PrePaidProgramQualifier4 } from "./PrePaidProgramQualifier4";
import { ProgramStatusQualifier4 } from "./ProgramStatusQualifier4";

/**
 * ProgramQualifier
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface ProgramQualifier4 {
    /** DiscountProgramQualifier */
    DiscountProgramQualifier?: DiscountProgramQualifier4;
    /** IncentiveProgramQualifier */
    IncentiveProgramQualifier?: IncentiveProgramQualifier4;
    /** PrePaidProgramQualifier */
    PrePaidProgramQualifier?: PrePaidProgramQualifier4;
    /** ProgramStatusQualifier */
    ProgramStatusQualifier?: ProgramStatusQualifier4;
}
