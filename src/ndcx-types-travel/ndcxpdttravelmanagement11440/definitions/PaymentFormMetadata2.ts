import { AugmentationPoint4 } from "./AugmentationPoint4";

/**
 * PaymentFormMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface PaymentFormMetadata2 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint4;
    /** ContextSimpleType|pattern */
    CustomerFileReference?: string;
    /** xs:positiveInteger */
    ExtendedPaymentCode?: string;
    /** DescriptionSimpleType|xs:string|minLength */
    Text?: string;
    /** DescriptionSimpleType|xs:string|minLength */
    CorporateContractCode?: string;
}
