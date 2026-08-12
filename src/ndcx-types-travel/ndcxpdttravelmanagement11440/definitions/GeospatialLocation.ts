
/**
 * GeospatialLocation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface GeospatialLocation {
    /** PositionNumberType|xs:double */
    PointLatitudeNumber?: number;
    /** PositionNumberType|xs:double */
    PointLongitudeNumber?: number;
    /** xs:decimal */
    PointAltitudeMeasure?: number;
}
