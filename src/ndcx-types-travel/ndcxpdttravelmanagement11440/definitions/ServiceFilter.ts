
/**
 * ServiceFilter
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface ServiceFilter {
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    GroupCode?: string;
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    SubGroupCode?: Array<string>;
}
