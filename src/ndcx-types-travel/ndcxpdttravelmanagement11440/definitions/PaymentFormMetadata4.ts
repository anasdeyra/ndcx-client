import { AugmentationPoint6 } from "./AugmentationPoint6";

/**
 * PaymentFormMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface PaymentFormMetadata4 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint6;
    /** ContextSimpleType|pattern */
    CustomerFileReference?: string;
    /** xs:positiveInteger */
    ExtendedPaymentCode?: string;
    /** DescriptionSimpleType|xs:string|minLength */
    Text?: string;
    /** DescriptionSimpleType|xs:string|minLength */
    CorporateContractCode?: string;
}
