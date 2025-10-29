import type React from "react"

interface EmailTemplateBaseProps {
  children: React.ReactNode
  previewText?: string
}

export function EmailTemplateBase({ children, previewText }: EmailTemplateBaseProps) {
  return (
    <html>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>cliqueimovel.com</title>
        {previewText && (
          <div
            style={{ display: "none", overflow: "hidden", lineHeight: "1px", opacity: 0, maxHeight: 0, maxWidth: 0 }}
          >
            {previewText}
          </div>
        )}
      </head>
      <body
        style={{
          margin: 0,
          padding: 0,
          backgroundColor: "#f6f9fc",
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, sans-serif',
        }}
      >
        <table role="presentation" style={{ width: "100%", borderCollapse: "collapse" }}>
          <tr>
            <td align="center" style={{ padding: "40px 0" }}>
              <table
                role="presentation"
                style={{
                  width: "600px",
                  maxWidth: "600px",
                  backgroundColor: "#ffffff",
                  borderRadius: "8px",
                  boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                }}
              >
                {/* Header */}
                <tr>
                  <td
                    style={{
                      padding: "40px 40px 20px 40px",
                      borderBottom: "1px solid #e5e7eb",
                    }}
                  >
                    <table role="presentation" style={{ width: "100%" }}>
                      <tr>
                        <td>
                          <img
                            src="https://cliqueimovel.com/logo.png"
                            alt="cliqueimovel.com"
                            style={{ height: "40px" }}
                          />
                        </td>
                        <td align="right">
                          <span
                            style={{
                              color: "#6b7280",
                              fontSize: "14px",
                              fontWeight: "500",
                            }}
                          >
                            cliqueimovel.com
                          </span>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                {/* Content */}
                <tr>
                  <td style={{ padding: "40px" }}>{children}</td>
                </tr>

                {/* Footer */}
                <tr>
                  <td
                    style={{
                      padding: "20px 40px 40px 40px",
                      borderTop: "1px solid #e5e7eb",
                      backgroundColor: "#f9fafb",
                    }}
                  >
                    <table role="presentation" style={{ width: "100%" }}>
                      <tr>
                        <td style={{ textAlign: "center" }}>
                          <p
                            style={{
                              margin: "0 0 10px 0",
                              color: "#6b7280",
                              fontSize: "14px",
                            }}
                          >
                            © 2024 cliqueimovel.com - Todos os direitos reservados
                          </p>
                          <p
                            style={{
                              margin: "0",
                              color: "#9ca3af",
                              fontSize: "12px",
                            }}
                          >
                            Rua Augusta, 123 - São Paulo, SP | (11) 3456-7890
                          </p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>
  )
}
