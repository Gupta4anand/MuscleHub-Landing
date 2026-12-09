import signatureHtml from '../assets/signature.html?raw';

const htmlWithAbsoluteScript = signatureHtml.replace(
  'src="template-data.js"',
  'src="/signature/template-data.js"'
);

export function Signature() {
  return (
    <iframe
      srcDoc={htmlWithAbsoluteScript}
      title="Signature Plates — Vehicle Number Price List Generator"
      className="w-full h-screen border-0 block"
    />
  );
}
