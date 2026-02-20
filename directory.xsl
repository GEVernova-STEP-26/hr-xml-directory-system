<?xml version="1.0" encoding="UTF-8"?>

<xsl:stylesheet version="1.0"
xmlns:xsl="http://www.w3.org/1999/XSL/Transform">

<xsl:template match="/">

<table id="employeeTable">
<tr>
<th>Reg No</th>
<th>Name</th>
<th>Department</th>
<th>Skills</th>
<th>Project</th>
</tr>

<xsl:for-each select="employees/employee">
<tr>
<td><xsl:value-of select="regNo"/></td>
<td><xsl:value-of select="name"/></td>
<td><xsl:value-of select="department"/></td>
<td>
<xsl:for-each select="skill">
<span class="badge">
<xsl:value-of select="."/>
</span>
</xsl:for-each>
</td>
<td><xsl:value-of select="project"/></td>
</tr>
</xsl:for-each>

</table>

</xsl:template>
</xsl:stylesheet>