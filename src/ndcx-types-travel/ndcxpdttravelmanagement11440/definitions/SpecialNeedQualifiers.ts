import { Code } from "./Code";

/**
 * SpecialNeedQualifiers
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface SpecialNeedQualifiers {
    /** Code */
    Code?: Code;
    /** ShortDescSimpleType|xsd:string|maxLength */
    Description?: string;
    /** ContextSimpleType|xsd:string|minLength,maxLength */
    DescContext?: string;
}
