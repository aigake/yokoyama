
import { useState } from "react";

export default function KakejikuApp() {
  const [mainImage, setMainImage] = useState(null);
  const [borderStyle, setBorderStyle] = useState("style1");
  const [rodType, setRodType] = useState("wood");

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setMainImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="p-4 space-y-6">
      <h1 className="text-2xl font-bold">掛け軸 着せ替えアプリ（プロトタイプ）</h1>
      <div className="space-y-4">
        <div>
          <label>本紙画像をアップロード</label>
          <input type="file" accept="image/*" onChange={handleImageUpload} />
        </div>
        <div>
          <label>表装のスタイル選択</label>
          <select value={borderStyle} onChange={(e) => setBorderStyle(e.target.value)}>
            <option value="style1">伝統模様（竹）</option>
            <option value="style2">無地（黒）</option>
            <option value="style3">花柄（モダン）</option>
          </select>
        </div>
        <div>
          <label>軸先の種類選択</label>
          <select value={rodType} onChange={(e) => setRodType(e.target.value)}>
            <option value="wood">木製（茶）</option>
            <option value="metal">金属（銀）</option>
            <option value="lacquer">漆塗り（黒）</option>
          </select>
        </div>
      </div>
      <div className="mt-4 border p-4 bg-white">
        <h2 className="text-xl font-semibold mb-2">プレビュー</h2>
        <div className={`p-2 ${borderStyle}`}>
          {mainImage ? (
            <img src={mainImage} alt="本紙" className="mx-auto max-h-96 object-contain" />
          ) : (
            <p className="text-center text-gray-400">画像が未設定です</p>
          )}
        </div>
        <div className="text-center mt-2 text-sm text-gray-600">
          軸先タイプ: {rodType}
        </div>
      </div>
    </div>
  );
}
