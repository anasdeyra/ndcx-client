import { AugmentationPoint7 } from "./AugmentationPoint7";

/**
 * PaymentFormMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface PaymentFormMetadata5 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint7;
    /** ContextSimpleType|pattern */
    CustomerFileReference?: string;
    /** xs:positiveInteger */
    ExtendedPaymentCode?: string;
    /** DescriptionSimpleType|xs:string|minLength */
    Text?: string;
    /** DescriptionSimpleType|xs:string|minLength */
    CorporateContractCode?: string;
}
