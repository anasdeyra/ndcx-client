
/**
 * FOID
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderChangeRQ_v1`
 */
export interface Foid {
    /** CreditCardVendorCodeType|xs:token|pattern */
    CreditCardVendorCode?: string;
    /** ID_Type|xs:token */
    FOID_ID?: string;
    /** TextType|xs:string */
    FOID_TypeText?: string;
}
