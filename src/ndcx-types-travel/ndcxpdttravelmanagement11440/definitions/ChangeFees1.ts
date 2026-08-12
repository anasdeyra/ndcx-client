
/**
 * ChangeFees
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface ChangeFees1 {
    /** ID_Type|xs:token */
    PenaltyID?: string;
    /** IndType|xs:boolean */
    UpgradeFeeInd?: boolean;
    /** PenaltyTypeCodeType|PenaltyTypeContentType */
    TypeCode?: string;
    /** TextType|xs:string */
    DescText?: string;
    /** PenaltyAppCodeType|PenaltyAppContentType */
    AppCode?: string;
    /** IndType|xs:boolean */
    CancelFeeInd?: boolean;
    /** IndType|xs:boolean */
    ChangeFeeInd?: boolean;
    /** xs:decimal */
    PenaltyAmount?: number;
    /** PercentType|xs:decimal */
    PenaltyPercent?: number;
}
