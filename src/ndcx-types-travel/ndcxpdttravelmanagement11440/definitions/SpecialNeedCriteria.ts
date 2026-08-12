import { Code3 } from "./Code3";

/**
 * SpecialNeedCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface SpecialNeedCriteria {
    /** Code */
    Code?: Code3;
    /** ShortDescSimpleType|xs:string|maxLength */
    Description?: string;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    DescContext?: string;
}
