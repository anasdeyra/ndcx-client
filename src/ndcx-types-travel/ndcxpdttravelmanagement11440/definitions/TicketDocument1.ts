
/** TicketDocument */
export interface TicketDocument1 {
    /** xs:string|minLength,maxLength */
    TicketDocNbr?: string;
    /** xs:date */
    DateOfIssue?: Date;
    /** AirportCitySimpleType */
    TicketingLocation?: string;
    /** xs:integer|minInclusive,maxInclusive */
    CouponNumber?: string;
}
