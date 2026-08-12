
/**
 * DestArrivalRequest
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface DestArrivalRequest {
    /** IATA_LocationCodeType|IATA_LocationCodeContentType */
    IATA_LocationCode?: string;
    /** DateType|xs:date */
    Date?: Date;
    /** TimeType|xs:time */
    Time?: string;
    /** xs:decimal */
    TimeBeforeMeasure?: number;
    /** xs:decimal */
    TimeAfterMeasure?: number;
    /** StationNameType|xs:token|minLength,maxLength */
    StationName?: string;
    /** NameType|xs:token */
    TerminalName?: string;
}
