
/**
 * SecurePaymentAuthenticationInstructionsVersion1
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderViewRS_v1`
 */
export interface SecurePaymentAuthenticationInstructionsVersion11 {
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
