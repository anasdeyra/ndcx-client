import { DiscountProgramQualifier } from "./DiscountProgramQualifier";
import { IncentiveProgramQualifier } from "./IncentiveProgramQualifier";
import { PrePaidProgramQualifier } from "./PrePaidProgramQualifier";
import { ProgramStatusQualifier } from "./ProgramStatusQualifier";

/**
 * ProgramQualifier
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface ProgramQualifier {
    /** DiscountProgramQualifier */
    DiscountProgramQualifier?: DiscountProgramQualifier;
    /** IncentiveProgramQualifier */
    IncentiveProgramQualifier?: IncentiveProgramQualifier;
    /** PrePaidProgramQualifier */
    PrePaidProgramQualifier?: PrePaidProgramQualifier;
    /** ProgramStatusQualifier */
    ProgramStatusQualifier?: ProgramStatusQualifier;
}
