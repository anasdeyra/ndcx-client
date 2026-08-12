
/**
 * BaggagePricingCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface BaggagePricingCriteria1 {
    /** BaggageTypeCodeType|BaggageTypeContentType */
    BaggageOptionCode?: Array<string>;
    /** IndType|xs:boolean */
    FixedPrepaidInd?: boolean;
    /** ID_Type|xs:token */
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
