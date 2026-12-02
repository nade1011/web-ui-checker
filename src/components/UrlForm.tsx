
type UrlFormProps = {
    url: string;
    onUrlChange: (value: string) => void;
    onCheck: () => Promise<void>;
};

export default function UrlForm({ url, onUrlChange, onCheck }: UrlFormProps) {
    return(
        <div>
            <input
             type="url"
             placeholder="https://example.com"
             value={url}
             onChange={(e) => onUrlChange(e.target.value)}
             />

             <button onClick={onCheck}>check</button>
        </div>
    );
}