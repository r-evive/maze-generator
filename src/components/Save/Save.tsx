import { useEffect, useRef, useState, type Ref, type RefObject } from "react";
import domtoimage from 'dom-to-image';
import { saveAs } from 'file-saver';

const Save = () => {
	const [isSaving, setIsSaving] = useState(false);
	const isSavingRef = useRef<boolean>(false);

	const handleSave = async () =>{
		if(isSavingRef.current) return;
		const mazeElement = document.getElementById('maze');

		if(!mazeElement) return;
		isSavingRef.current = true;
		setIsSaving(true);

		await new Promise<void>(r => requestAnimationFrame(() => requestAnimationFrame(() => r())));

		domtoimage.toBlob(mazeElement)
		.then(function (blob) {
			saveAs(blob, `naze_${Date.now()}.png`);
		}).catch(() => {}).finally(() => {
			isSavingRef.current = false;
			setIsSaving(false);
		})
	}

	return <button className="maze-generate" onClick={handleSave} disabled={isSaving}>{isSaving ? 'Please wait...' : 'Save'}</button>
}

export default Save
