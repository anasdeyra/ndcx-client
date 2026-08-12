
/**
 * GeospatialLocation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCreateRQ_v1`
 */
export interface GeospatialLocation3 {
    /** CodeType|xs:token */
    NaturalAreaGeocode?: string;
    /** NumberType|xs:decimal */
    PointLatitudeNumber?: number;
    /** NumberType|xs:decimal */
    PointLongitudeNumber?: number;
    /** NumberType|xs:decimal */
    PointElevationNumber?: number;
}
