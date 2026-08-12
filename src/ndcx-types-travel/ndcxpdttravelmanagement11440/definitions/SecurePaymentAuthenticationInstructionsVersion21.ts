
/**
 * SecurePaymentAuthenticationInstructionsVersion2
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderViewRS_v1`
 */
export interface SecurePaymentAuthenticationInstructionsVersion21 {
    /** NumberType|xs:decimal */
    AcquirerBankIdentificationNumber?: number;
    /** IndType|xs:boolean */
    ChallengeMandateInd?: boolean;
    /** URI_Type|xs:anyURI */
    RequestorURI?: string;
}
