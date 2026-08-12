
/**
 * BaggagePricingCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface BaggagePricingCriteria {
    /** BaggageTypeCodeType|BaggageTypeContentType */
    BaggageOptionCode?: Array<string>;
    /** IndType|xs:boolean */
    FixedPrepaidInd?: boolean;
    /** ID_Type|xsd:token */
    CommercialAgreementID?: string;
    /** IndType|xs:boolean */
    DeferralInd?: boolean;
    /** IndType|xs:boolean */
    IncludeSettlementInd?: boolean;
    /** MessageFunctionCodeType|MessageFunctionCodeContentType */
    RequestedActionCode?: string;
    /** CodeType|xs:token */
    OptionalChargesCode?: string;
}
