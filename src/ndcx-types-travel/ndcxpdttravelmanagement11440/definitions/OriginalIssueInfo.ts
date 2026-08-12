
/** OriginalIssueInfo */
export interface OriginalIssueInfo {
    /** xs:string|pattern */
    IssuingAgentID?: string;
    /** xs:date */
    DateOfIssue?: Date;
    /** AirportCitySimpleType|xs:string|length */
    LocationCode?: string;
    /** xs:string|minLength,maxLength */
    TicketDocumentNbr?: string;
}
