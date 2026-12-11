<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="3.0"
    xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
    xmlns:map="http://www.w3.org/2005/xpath-functions/map">

    <xsl:output method="text" encoding="UTF-8"/>

    <xsl:template match="/toc">
        <xsl:variable name="index" select="
            map:merge(
                for $j in journal[@vol and @issue]
                return map:merge(
                    for $id in $j//list[@id='articles']/item/@id ! string()
                    return map:entry(
                        $id,
                        'vol/' || $j/@vol || '/' || $j/@issue || '/' ||
                        $id || '/' || $id || '.html'
                    )
                )
            )
        "/>

        <xsl:sequence select="
            'window.dhqArticleIndex = ' ||
            serialize($index, map{'method': 'json'}) ||
            ';'
        "/>
    </xsl:template>

</xsl:stylesheet>