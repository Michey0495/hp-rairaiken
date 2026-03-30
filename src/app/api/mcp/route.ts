const shopInfo = {
  name: "来々軒",
  description:
    "大正時代末期創業、青森県弘前市の津軽ラーメン元祖。100年食堂として知られる老舗ラーメン店。",
  address: "〒036-8214 青森県弘前市大字茂森町16",
  phone: "0172-32-4828",
  hours: {
    "月・火・金・土": "11:00〜14:00 / 17:30〜19:30",
    "水・日": "11:00〜14:00",
  },
  closedDays: "木曜日",
  seats: 18,
  reservation: false,
  payment: "現金のみ",
  parking: "あり（店前2台・裏5台 計7台）",
  menu: ["中華そば", "ヂャヂャラーメン", "塩焼きそば", "餃子"],
  priceRange: "~999円",
  pages: ["/", "/menu", "/info", "/contact"],
};

export async function GET() {
  return Response.json({
    name: "来々軒 MCP Server",
    version: "1.0.0",
    description:
      "来々軒の店舗情報を提供するMCPエンドポイント。AIエージェント向け。",
    capabilities: ["shop-info"],
    data: shopInfo,
  });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const action = (body as { action?: string }).action;

  if (action === "get-shop-info") {
    return Response.json({ result: shopInfo });
  }

  if (action === "get-hours") {
    return Response.json({
      result: {
        hours: shopInfo.hours,
        closedDays: shopInfo.closedDays,
      },
    });
  }

  if (action === "get-menu") {
    return Response.json({
      result: {
        menu: shopInfo.menu,
        priceRange: shopInfo.priceRange,
      },
    });
  }

  return Response.json(
    {
      error: "Unknown action",
      availableActions: ["get-shop-info", "get-hours", "get-menu"],
    },
    { status: 400 }
  );
}
