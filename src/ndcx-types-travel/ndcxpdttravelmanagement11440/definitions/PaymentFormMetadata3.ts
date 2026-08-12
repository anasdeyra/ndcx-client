import { AugmentationPoint5 } from "./AugmentationPoint5";

/**
 * PaymentFormMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface PaymentFormMetadata3 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint5;
    /** ContextSimpleType|pattern */
    CustomerFileReference?: string;
    /** xs:positiveInteger */
    ExtendedPaymentCode?: string;
    /** DescriptionSimpleType|xs:string|minLength */
    Text?: string;
    /** DescriptionSimpleType|xs:string|minLength */
    CorporateContractCode?: string;
}
