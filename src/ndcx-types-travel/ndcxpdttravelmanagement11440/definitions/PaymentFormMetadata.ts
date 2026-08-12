import { AugmentationPoint } from "./AugmentationPoint";

/**
 * PaymentFormMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface PaymentFormMetadata {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint;
    /** ContextSimpleType|pattern */
    CustomerFileReference?: string;
    /** xsd:positiveInteger */
    ExtendedPaymentCode?: string;
    /** DescriptionSimpleType|xsd:string|minLength */
    Text?: string;
    /** DescriptionSimpleType|xsd:string|minLength */
    CorporateContractCode?: string;
}
