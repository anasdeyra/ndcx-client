import { Individual9 } from "./Individual9";

/**
 * PaymentCard
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderRetrieveRQ_v1`
 */
export interface PaymentCard8 {
    /** MaskedCardID_Type|xs:token|pattern */
    MaskedCardID?: string;
    /** ID_Type|xs:token */
    TokenizedCardID?: string;
    /** CreditCardVendorCodeType|xs:token|pattern */
    CreditCardVendorCode?: string;
    /** PayCardDateSimpleType */
    EffectiveDate?: string;
    /** PayCardDateSimpleType */
    ExpirationDate?: string;
    /** CardholderName */
    CardholderName?: Individual9;
}
