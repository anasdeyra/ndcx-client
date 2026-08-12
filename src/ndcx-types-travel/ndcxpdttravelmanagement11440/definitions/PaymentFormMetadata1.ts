import { AugmentationPoint3 } from "./AugmentationPoint3";

/**
 * PaymentFormMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface PaymentFormMetadata1 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint3;
    /** ContextSimpleType|pattern */
    CustomerFileReference?: string;
    /** xs:long */
    ExtendedPaymentCode?: number;
    /** DescriptionSimpleType|xs:string|minLength */
    Text?: string;
    /** DescriptionSimpleType|xs:string|minLength */
    CorporateContractCode?: string;
}
