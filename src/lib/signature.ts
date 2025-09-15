import { useSignMessage } from "wagmi";

// 创建自定义 Hook
export function useSignMessageWithErrorHandling() {
  const { signMessageAsync } = useSignMessage();

  const signMessage = async (message: string): Promise<string> => {
    try {
      const signature = await signMessageAsync({ message });
      return signature;
    } catch (error: any) {
      handleSignMessageError(error);
      return "";
    }
  };

  return { signMessage };
}

function handleSignMessageError(error: any) {
  if (
    error?.message?.toLowerCase().includes("user rejected") ||
    error?.message?.toLowerCase().includes("user denied")
  ) {
    // 用户取消
    alert("您已取消签名");
  } else {
    alert("签名失败: " + (error?.message || "未知错误"));
  }
}
