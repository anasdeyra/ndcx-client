
/**
 * Media
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderViewRS_v1`
 */
export interface Media7 {
    /** ID_Type|xs:token */
    MediaID?: string;
    /** xs:base64Binary */
    BinaryObject?: string;
    /** TextType|xs:string */
    DescText?: Array<string>;
    /** xs:decimal */
    FileSizeMeasure?: number;
    /** xs:decimal */
    HeightMeasure?: number;
    /** xs:decimal */
    WidthMeasure?: number;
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
