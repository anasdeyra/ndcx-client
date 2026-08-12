
/**
 * SecurePaymentVersion2
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCreateRQ_v1`
 */
export interface SecurePaymentVersion22 {
    /** NameType|xs:token */
    AuthenticationMerchantName?: string;
    /** TextType|xs:string */
    AuthenticationTokenValue?: string;
    /** TextType|xs:string */
    AuthenticationValue?: string;
    /** CardNumberCollectionCodeType|CardNumberCollectionCodeContentType */
    CardNumberCollectionCode?: string;
    /** ID_Type|xs:token */
    DirectoryServerTrxID?: string;
    /** TextType|xs:string */
    ElectronicCommerceInd?: string;
    /** PayerAuthenticationExemptionCodeType|PayerAuthenticationExemptionCodeContentType */
    PayerAuthenticationExemptionCode?: string;
    /** PayerAuthenticationFailureToCompleteCodeType|PayerAuthenticationFailureToCompleteCodeContentType */
    PayerAuthenticationFailureToCompleteCode?: string;
    /** PaymentTrxChannelCodeType|PaymentTrxChannelCodeContentType */
    PaymentTrxChannelCode?: string;
    /** TextType|xs:string */
    ProgramProtocolText?: string;
    /** TextType|xs:string */
    TrxStatusReasonText?: string;
    /** TextType|xs:string */
    TrxStatusText?: Array<string>;
}
