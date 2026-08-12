
/**
 * Discount
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Discount3 {
    /** xs:decimal */
    DiscountAmount?: number;
    /** xs:int */
    DiscountPercent?: number;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    Application?: string;
    /** DescriptionSimpleType|xs:string|minLength */
    Description?: string;
}
