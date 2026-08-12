import { Code8 } from "./Code8";

/**
 * SpecialNeedQualifiers
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface SpecialNeedQualifiers4 {
    /** Code */
    Code?: Code8;
    /** ShortDescSimpleType|xs:string|maxLength */
    Description?: string;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    DescContext?: string;
}
