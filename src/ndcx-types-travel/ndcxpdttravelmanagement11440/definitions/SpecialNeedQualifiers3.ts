import { Code6 } from "./Code6";

/**
 * SpecialNeedQualifiers
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface SpecialNeedQualifiers3 {
    /** Code */
    Code?: Code6;
    /** ShortDescSimpleType|xs:string|maxLength */
    Description?: string;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    DescContext?: string;
}
