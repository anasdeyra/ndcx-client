
/**
 * Media
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Media {
    /** ID_Type|xsd:token */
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
