
/**
 * SecurePaymentAuthenticationInstructionsVersion1
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCreateRQ_v1`
 */
export interface SecurePaymentAuthenticationInstructionsVersion12 {
    /** ID_Type|xs:token */
    AuthenticationTrxID?: string;
    /** TextType|xs:string */
    MerchantDataText?: string;
    /** TextType|xs:string */
    PayerAuthenticationRequestText?: string;
    /** URI_Type|xs:anyURI */
    RedirectionURI?: string;
    /** URI_Type|xs:anyURI */
    TerminationURI?: string;
}
