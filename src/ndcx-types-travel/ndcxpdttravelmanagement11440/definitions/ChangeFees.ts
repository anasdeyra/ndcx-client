
/**
 * ChangeFees
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface ChangeFees {
    /** ID_Type|xs:token */
    PenaltyID?: string;
    /** PenaltyTypeCodeType|PenaltyTypeCodeContentType */
    TypeCode?: string;
    /** IndType|xs:boolean */
    UpgradeFeeInd?: boolean;
    /** xs:decimal */
    PenaltyAmount?: number;
    /** PercentType|xs:decimal */
    PenaltyPercent?: number;
    /** TextType|xs:string */
    DescText?: Array<string>;
    /** PenaltyAppCodeType|PenaltyAppCodeContentType */
    AppCode?: string;
    /** IndType|xs:boolean */
    CancelFeeInd?: boolean;
    /** IndType|xs:boolean */
    ChangeFeeInd?: boolean;
}
