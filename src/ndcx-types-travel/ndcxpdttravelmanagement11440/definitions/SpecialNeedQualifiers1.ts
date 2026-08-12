import { Code4 } from "./Code4";

/**
 * SpecialNeedQualifiers
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface SpecialNeedQualifiers1 {
    /** Code */
    Code?: Code4;
    /** ShortDescSimpleType|xs:string|maxLength */
    Description?: string;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    DescContext?: string;
}
