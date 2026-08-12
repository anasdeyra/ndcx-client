import { Code5 } from "./Code5";

/**
 * SpecialNeedQualifiers
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface SpecialNeedQualifiers2 {
    /** Code */
    Code?: Code5;
    /** ShortDescSimpleType|xs:string|maxLength */
    Description?: string;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    DescContext?: string;
}
