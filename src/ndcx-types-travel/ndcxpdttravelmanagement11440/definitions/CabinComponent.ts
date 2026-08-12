
/**
 * CabinComponent
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface CabinComponent {
    /** CodeType|xs:token */
    CabinComponentTypeCode?: string;
    /** NumberType|xs:decimal */
    FirstRowNumber?: number;
    /** NumberType|xs:decimal */
    LastRowNumber?: number;
    /** ID_Type|xs:token */
    ColumnID?: Array<string>;
    /** CodeType|xs:token */
    PositionCode?: string;
    /** xs:decimal */
    AbsoluteWidthMeasure?: number;
    /** xs:decimal */
    AbsoluteLengthMeasure?: number;
    /** CodeType|xs:token */
    OrientationCode?: string;
    /** NumberType|xs:decimal */
    RowEquivLengthNumber?: number;
    /** NumberType|xs:decimal */
    ColumnEquivWidthNumber?: number;
}
