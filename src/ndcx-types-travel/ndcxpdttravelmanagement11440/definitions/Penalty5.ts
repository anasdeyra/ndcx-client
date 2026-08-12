
/**
 * Penalty
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface Penalty5 {
    /** ID_Type|xs:token */
    PenaltyID?: string;
    /** PenaltyTypeCodeType|PenaltyTypeContentType */
    TypeCode?: string;
    /** IndType|xs:boolean */
    UpgradeFeeInd?: boolean;
    /** xs:decimal */
    PenaltyAmount?: number;
    /** PercentType|xs:decimal */
    PenaltyPercent?: number;
    /** TextType|xs:string */
    DescText?: Array<string>;
    /** PenaltyAppCodeType|xs:string */
    AppCode?: string;
    /** IndType|xs:boolean */
    CancelFeeInd?: boolean;
    /** IndType|xs:boolean */
    ChangeFeeInd?: boolean;
}
