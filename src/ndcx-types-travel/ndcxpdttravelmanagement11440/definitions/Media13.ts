
/**
 * Media
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface Media13 {
    /** ID_Type|xs:token */
    MediaID?: string;
    /** TextType|xs:string */
    DescText?: string;
    /** TextType|xs:string */
    MimeTypeText?: string;
    /** UniformResourceID_Type|xs:anyURI */
    URL?: string;
    /** xs:decimal */
    FileSizeMeasure?: number;
    /** xs:decimal */
    WidthMeasure?: number;
    /** xs:decimal */
    HeightMeasure?: number;
    /** TextType|xs:string */
    HintText?: string;
    /** TextType|xs:string */
    RenderingInstructionsText?: string;
    /** TextType|xs:string */
    RenderingMethodText?: string;
    /** TextType|xs:string */
    RenderingOutputFormatText?: string;
    /** TextType|xs:string */
    RenderingOverviewText?: string;
}
